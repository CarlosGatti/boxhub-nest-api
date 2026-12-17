import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleImportBatchWhereInput } from './csp-schedule-import-batch-where.input';

@InputType()
export class CspScheduleImportBatchListRelationFilter {

    @Field(() => CspScheduleImportBatchWhereInput, {nullable:true})
    every?: CspScheduleImportBatchWhereInput;

    @Field(() => CspScheduleImportBatchWhereInput, {nullable:true})
    some?: CspScheduleImportBatchWhereInput;

    @Field(() => CspScheduleImportBatchWhereInput, {nullable:true})
    none?: CspScheduleImportBatchWhereInput;
}
