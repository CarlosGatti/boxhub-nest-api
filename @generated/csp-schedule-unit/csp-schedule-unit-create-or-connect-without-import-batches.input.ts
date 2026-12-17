import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutImportBatchesInput } from './csp-schedule-unit-create-without-import-batches.input';

@InputType()
export class CspScheduleUnitCreateOrConnectWithoutImportBatchesInput {

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitCreateWithoutImportBatchesInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutImportBatchesInput)
    create!: CspScheduleUnitCreateWithoutImportBatchesInput;
}
