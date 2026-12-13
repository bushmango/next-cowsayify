import { ITableMetadata } from '../common/dynamo/dynamo'

export const razCowsay: ITableMetadata = {
  tableName: 'cowsay',
  hashKey: 'hk',
  data: {
    hk: 'string',
    options: 'string',
    text: 'string',
    createdDateTime: 'string',
  },
}

export interface IDynamoCowsay {
  hk: string
  options: string
  text: string
  createdDateTime: string
}
