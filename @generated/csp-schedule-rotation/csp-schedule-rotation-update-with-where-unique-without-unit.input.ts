import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRotationWhereUniqueInput } from './csp-schedule-rotation-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRotationUpdateWithoutUnitInput } from './csp-schedule-rotation-update-without-unit.input';

@InputType()
export class CspScheduleRotationUpdateWithWhereUniqueWithoutUnitInput {

    @Field(() => CspScheduleRotationWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRotationWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleRotationUpdateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleRotationUpdateWithoutUnitInput)
    data!: CspScheduleRotationUpdateWithoutUnitInput;
}
