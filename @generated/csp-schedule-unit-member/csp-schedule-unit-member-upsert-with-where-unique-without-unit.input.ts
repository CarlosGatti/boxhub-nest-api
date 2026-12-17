import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberUpdateWithoutUnitInput } from './csp-schedule-unit-member-update-without-unit.input';
import { CspScheduleUnitMemberCreateWithoutUnitInput } from './csp-schedule-unit-member-create-without-unit.input';

@InputType()
export class CspScheduleUnitMemberUpsertWithWhereUniqueWithoutUnitInput {

    @Field(() => CspScheduleUnitMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>;

    @Field(() => CspScheduleUnitMemberUpdateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberUpdateWithoutUnitInput)
    update!: CspScheduleUnitMemberUpdateWithoutUnitInput;

    @Field(() => CspScheduleUnitMemberCreateWithoutUnitInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberCreateWithoutUnitInput)
    create!: CspScheduleUnitMemberCreateWithoutUnitInput;
}
