import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutRotationsInput } from './csp-schedule-unit-create-without-rotations.input';

@InputType()
export class CspScheduleUnitCreateOrConnectWithoutRotationsInput {

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitCreateWithoutRotationsInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutRotationsInput)
    create!: CspScheduleUnitCreateWithoutRotationsInput;
}
