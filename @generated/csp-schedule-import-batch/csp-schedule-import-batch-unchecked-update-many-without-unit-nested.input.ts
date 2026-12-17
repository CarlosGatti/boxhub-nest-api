import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleImportBatchCreateWithoutUnitInput } from './csp-schedule-import-batch-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleImportBatchCreateOrConnectWithoutUnitInput } from './csp-schedule-import-batch-create-or-connect-without-unit.input';
import { CspScheduleImportBatchUpsertWithWhereUniqueWithoutUnitInput } from './csp-schedule-import-batch-upsert-with-where-unique-without-unit.input';
import { CspScheduleImportBatchCreateManyUnitInputEnvelope } from './csp-schedule-import-batch-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleImportBatchWhereUniqueInput } from './csp-schedule-import-batch-where-unique.input';
import { CspScheduleImportBatchUpdateWithWhereUniqueWithoutUnitInput } from './csp-schedule-import-batch-update-with-where-unique-without-unit.input';
import { CspScheduleImportBatchUpdateManyWithWhereWithoutUnitInput } from './csp-schedule-import-batch-update-many-with-where-without-unit.input';
import { CspScheduleImportBatchScalarWhereInput } from './csp-schedule-import-batch-scalar-where.input';

@InputType()
export class CspScheduleImportBatchUncheckedUpdateManyWithoutUnitNestedInput {

    @Field(() => [CspScheduleImportBatchCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleImportBatchCreateWithoutUnitInput)
    create?: Array<CspScheduleImportBatchCreateWithoutUnitInput>;

    @Field(() => [CspScheduleImportBatchCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleImportBatchCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleImportBatchCreateOrConnectWithoutUnitInput>;

    @Field(() => [CspScheduleImportBatchUpsertWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleImportBatchUpsertWithWhereUniqueWithoutUnitInput)
    upsert?: Array<CspScheduleImportBatchUpsertWithWhereUniqueWithoutUnitInput>;

    @Field(() => CspScheduleImportBatchCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleImportBatchCreateManyUnitInputEnvelope)
    createMany?: CspScheduleImportBatchCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleImportBatchWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleImportBatchWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleImportBatchWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleImportBatchWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleImportBatchWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleImportBatchWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleImportBatchWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleImportBatchWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleImportBatchWhereUniqueInput, 'id'>>;

    @Field(() => [CspScheduleImportBatchUpdateWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleImportBatchUpdateWithWhereUniqueWithoutUnitInput)
    update?: Array<CspScheduleImportBatchUpdateWithWhereUniqueWithoutUnitInput>;

    @Field(() => [CspScheduleImportBatchUpdateManyWithWhereWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleImportBatchUpdateManyWithWhereWithoutUnitInput)
    updateMany?: Array<CspScheduleImportBatchUpdateManyWithWhereWithoutUnitInput>;

    @Field(() => [CspScheduleImportBatchScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleImportBatchScalarWhereInput)
    deleteMany?: Array<CspScheduleImportBatchScalarWhereInput>;
}
