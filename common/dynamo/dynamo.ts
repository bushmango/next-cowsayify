import {
  CreateTableCommand,
  DynamoDBClient,
  KeySchemaElement,
  AttributeDefinition,
} from '@aws-sdk/client-dynamodb'
import {
  BatchWriteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
} from '@aws-sdk/lib-dynamodb'
import _ from 'lodash'
import { log } from '../log/log'

export type TData = 'string' | 'number' | 'binary' | 'boolean' //| 'date'
export const DataToDynamoDataMap = {
  string: 'S',
  number: 'N',
  binary: 'B',
  boolean: 'BOOL',
  //date: 'S',
} as const

export interface ITableMetadata {
  tableName: string
  hashKey: string
  rangeKey?: string
  data: {
    [key: string]: TData
  }
}

let _dynamoDb: DynamoDBClient | undefined
let _docClient: DynamoDBDocumentClient | undefined

export function getDynamo() {
  if (!_dynamoDb) {
    const accessKeyId = process.env.APP_AWS_ACCESS_KEY_ID
    const secretAccessKey = process.env.APP_AWS_SECRET_ACCESS_KEY
    _dynamoDb = new DynamoDBClient({
      // The cowsay table lives in us-east-1
      region: process.env.APP_AWS_REGION || 'us-east-1',
      // Fall back to the default AWS credential chain when not set explicitly
      credentials:
        accessKeyId && secretAccessKey
          ? { accessKeyId, secretAccessKey }
          : undefined,
    })
  }
  if (!_docClient) {
    _docClient = DynamoDBDocumentClient.from(_dynamoDb)
  }
  return { dynamoDb: _dynamoDb, docClient: _docClient }
}

export async function scan(
  tableMetadata: ITableMetadata,
  LastEvaluatedKey: any = undefined,
  ProjectionExpression: string | undefined = undefined,
  Limit: number | undefined = undefined,
) {
  let { docClient } = getDynamo()
  return await docClient.send(
    new ScanCommand({
      TableName: tableMetadata.tableName,
      // The SDK v3 marshaller throws on null, so only pass a real key
      ExclusiveStartKey: LastEvaluatedKey ?? undefined,
      ProjectionExpression,
      Limit,
    }),
  )
}

export async function get(
  tableMetadata: ITableMetadata,
  key: string,
  range?: string,
) {
  const Key: Record<string, any> = {
    [tableMetadata.hashKey]: key,
  }
  if (tableMetadata.rangeKey) {
    Key[tableMetadata.rangeKey] = range
  }

  let { docClient } = getDynamo()
  let result = await docClient.send(
    new GetCommand({ TableName: tableMetadata.tableName, Key }),
  )
  log('dynamo', 'get', tableMetadata.tableName, key, range)
  return result
}

export async function put(tableMetadata: ITableMetadata, item: any) {
  let { docClient } = getDynamo()
  return await docClient.send(
    new PutCommand({ TableName: tableMetadata.tableName, Item: item }),
  )
}

export async function putBulk(tableMetadata: ITableMetadata, items: any[]) {
  let putRequests = _.map(items, (c) => {
    let item: any = {}
    _.forOwn(c, (val, key) => {
      item[key] = val
    })
    return { PutRequest: { Item: item } }
  })

  let { docClient } = getDynamo()
  return await docClient.send(
    new BatchWriteCommand({
      RequestItems: {
        [tableMetadata.tableName]: putRequests,
      },
    }),
  )
}

export async function createTable(tableMetadata: ITableMetadata) {
  log('dynamo', 'create table', tableMetadata.tableName)

  let KeySchema: KeySchemaElement[] = [
    {
      AttributeName: tableMetadata.hashKey,
      KeyType: 'HASH',
    },
  ]
  let AttributeDefinitions: AttributeDefinition[] = [
    {
      AttributeName: tableMetadata.hashKey,
      AttributeType: DataToDynamoDataMap[
        tableMetadata.data[tableMetadata.hashKey]
      ] as any,
    },
  ]
  if (tableMetadata.rangeKey) {
    KeySchema.push({
      AttributeName: tableMetadata.rangeKey,
      KeyType: 'RANGE',
    })
    AttributeDefinitions.push({
      AttributeName: tableMetadata.rangeKey,
      AttributeType: DataToDynamoDataMap[
        tableMetadata.data[tableMetadata.rangeKey]
      ] as any,
    })
  }
  let { dynamoDb } = getDynamo()
  return await dynamoDb.send(
    new CreateTableCommand({
      TableName: tableMetadata.tableName,
      KeySchema,
      AttributeDefinitions,
      BillingMode: 'PAY_PER_REQUEST',
    }),
  )
}
