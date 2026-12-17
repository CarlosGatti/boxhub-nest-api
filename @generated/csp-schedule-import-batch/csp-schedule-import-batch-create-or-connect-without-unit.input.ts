import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleImportBatchWhereUniqueInput } from './csp-schedule-import-batch-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleImportBatchCreateWithoutUnitInput } from './csp-schedule-import-batch-create-without-unit.input';

@InputType()
export class CspScheduleImportBatchCreateOrConnectWithoutUnitInput {

    @Field(() => CspScheduleImportBatchWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleImportBatchWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleImportBatchCreateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleImportBatchCreateWithoutUnitInput)
    create!: CspScheduleImportBatchCreateWithoutUnitInput;
}
