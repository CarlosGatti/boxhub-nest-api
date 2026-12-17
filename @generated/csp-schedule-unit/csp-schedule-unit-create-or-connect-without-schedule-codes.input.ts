import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutScheduleCodesInput } from './csp-schedule-unit-create-without-schedule-codes.input';

@InputType()
export class CspScheduleUnitCreateOrConnectWithoutScheduleCodesInput {

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitCreateWithoutScheduleCodesInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutScheduleCodesInput)
    create!: CspScheduleUnitCreateWithoutScheduleCodesInput;
}
