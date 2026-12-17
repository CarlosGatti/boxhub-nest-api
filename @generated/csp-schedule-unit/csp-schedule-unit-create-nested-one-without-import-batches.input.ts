import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutImportBatchesInput } from './csp-schedule-unit-create-without-import-batches.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutImportBatchesInput } from './csp-schedule-unit-create-or-connect-without-import-batches.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';

@InputType()
export class CspScheduleUnitCreateNestedOneWithoutImportBatchesInput {

    @Field(() => CspScheduleUnitCreateWithoutImportBatchesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutImportBatchesInput)
    create?: CspScheduleUnitCreateWithoutImportBatchesInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutImportBatchesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutImportBatchesInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutImportBatchesInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;
}
