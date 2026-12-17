import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleImportBatchWhereUniqueInput } from './csp-schedule-import-batch-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleImportBatchUpdateWithoutUnitInput } from './csp-schedule-import-batch-update-without-unit.input';
import { CspScheduleImportBatchCreateWithoutUnitInput } from './csp-schedule-import-batch-create-without-unit.input';

@InputType()
export class CspScheduleImportBatchUpsertWithWhereUniqueWithoutUnitInput {

    @Field(() => CspScheduleImportBatchWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleImportBatchWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleImportBatchUpdateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleImportBatchUpdateWithoutUnitInput)
    update!: CspScheduleImportBatchUpdateWithoutUnitInput;

    @Field(() => CspScheduleImportBatchCreateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleImportBatchCreateWithoutUnitInput)
    create!: CspScheduleImportBatchCreateWithoutUnitInput;
}
