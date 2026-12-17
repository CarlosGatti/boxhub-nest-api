import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleImportBatchWhereInput } from './csp-schedule-import-batch-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspScheduleImportBatchArgs {

    @Field(() => CspScheduleImportBatchWhereInput, {nullable:true})
    @Type(() => CspScheduleImportBatchWhereInput)
    where?: CspScheduleImportBatchWhereInput;
}
