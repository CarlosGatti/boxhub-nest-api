import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateWithoutImportBatchesInput } from './csp-schedule-unit-update-without-import-batches.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutImportBatchesInput } from './csp-schedule-unit-create-without-import-batches.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitUpsertWithoutImportBatchesInput {

    @Field(() => CspScheduleUnitUpdateWithoutImportBatchesInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutImportBatchesInput)
    update!: CspScheduleUnitUpdateWithoutImportBatchesInput;

    @Field(() => CspScheduleUnitCreateWithoutImportBatchesInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutImportBatchesInput)
    create!: CspScheduleUnitCreateWithoutImportBatchesInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
