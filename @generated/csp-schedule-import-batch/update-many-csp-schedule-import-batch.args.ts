import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleImportBatchUpdateManyMutationInput } from './csp-schedule-import-batch-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspScheduleImportBatchWhereInput } from './csp-schedule-import-batch-where.input';

@ArgsType()
export class UpdateManyCspScheduleImportBatchArgs {

    @Field(() => CspScheduleImportBatchUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleImportBatchUpdateManyMutationInput)
    data!: CspScheduleImportBatchUpdateManyMutationInput;

    @Field(() => CspScheduleImportBatchWhereInput, {nullable:true})
    @Type(() => CspScheduleImportBatchWhereInput)
    where?: CspScheduleImportBatchWhereInput;
}
