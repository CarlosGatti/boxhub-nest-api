import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleCodeWhereUniqueInput } from './csp-schedule-code-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleCodeUpdateWithoutUnitInput } from './csp-schedule-code-update-without-unit.input';
import { CspScheduleCodeCreateWithoutUnitInput } from './csp-schedule-code-create-without-unit.input';

@InputType()
export class CspScheduleCodeUpsertWithWhereUniqueWithoutUnitInput {

    @Field(() => CspScheduleCodeWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleCodeWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleCodeWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleCodeUpdateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleCodeUpdateWithoutUnitInput)
    update!: CspScheduleCodeUpdateWithoutUnitInput;

    @Field(() => CspScheduleCodeCreateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleCodeCreateWithoutUnitInput)
    create!: CspScheduleCodeCreateWithoutUnitInput;
}
