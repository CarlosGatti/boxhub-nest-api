import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleImportBatchCreateWithoutUnitInput } from './csp-schedule-import-batch-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleImportBatchCreateOrConnectWithoutUnitInput } from './csp-schedule-import-batch-create-or-connect-without-unit.input';
import { CspScheduleImportBatchCreateManyUnitInputEnvelope } from './csp-schedule-import-batch-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleImportBatchWhereUniqueInput } from './csp-schedule-import-batch-where-unique.input';

@InputType()
export class CspScheduleImportBatchUncheckedCreateNestedManyWithoutUnitInput {

    @Field(() => [CspScheduleImportBatchCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleImportBatchCreateWithoutUnitInput)
    create?: Array<CspScheduleImportBatchCreateWithoutUnitInput>;

    @Field(() => [CspScheduleImportBatchCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleImportBatchCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleImportBatchCreateOrConnectWithoutUnitInput>;

    @Field(() => CspScheduleImportBatchCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleImportBatchCreateManyUnitInputEnvelope)
    createMany?: CspScheduleImportBatchCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleImportBatchWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleImportBatchWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>>;
}
