import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleImportBatchCreateInput } from './csp-schedule-import-batch-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleImportBatchArgs {

    @Field(() => CspScheduleImportBatchCreateInput, {nullable:false})
    @Type(() => CspScheduleImportBatchCreateInput)
    data!: CspScheduleImportBatchCreateInput;
}
