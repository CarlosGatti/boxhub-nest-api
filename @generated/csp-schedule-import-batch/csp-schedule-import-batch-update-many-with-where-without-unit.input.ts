import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleImportBatchScalarWhereInput } from './csp-schedule-import-batch-scalar-where.input';
import { Type } from 'class-transformer';
import { CspScheduleImportBatchUpdateManyMutationInput } from './csp-schedule-import-batch-update-many-mutation.input';

@InputType()
export class CspScheduleImportBatchUpdateManyWithWhereWithoutUnitInput {

    @Field(() => CspScheduleImportBatchScalarWhereInput, {nullable:false})
    @Type(() => CspScheduleImportBatchScalarWhereInput)
    where!: CspScheduleImportBatchScalarWhereInput;

    @Field(() => CspScheduleImportBatchUpdateManyMutationInput, {nullable:false})
    @Type(() => CspScheduleImportBatchUpdateManyMutationInput)
    data!: CspScheduleImportBatchUpdateManyMutationInput;
}
