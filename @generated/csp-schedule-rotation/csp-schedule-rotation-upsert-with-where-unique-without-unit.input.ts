import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleRotationWhereUniqueInput } from './csp-schedule-rotation-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleRotationUpdateWithoutUnitInput } from './csp-schedule-rotation-update-without-unit.input';
import { CspScheduleRotationCreateWithoutUnitInput } from './csp-schedule-rotation-create-without-unit.input';

@InputType()
export class CspScheduleRotationUpsertWithWhereUniqueWithoutUnitInput {

    @Field(() => CspScheduleRotationWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleRotationWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleRotationWhereUniqueInput, 'id'>;

    @Field(() => CspScheduleRotationUpdateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleRotationUpdateWithoutUnitInput)
    update!: CspScheduleRotationUpdateWithoutUnitInput;

    @Field(() => CspScheduleRotationCreateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleRotationCreateWithoutUnitInput)
    create!: CspScheduleRotationCreateWithoutUnitInput;
}
