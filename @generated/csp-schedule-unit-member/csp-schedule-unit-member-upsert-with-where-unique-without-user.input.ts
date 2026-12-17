import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberUpdateWithoutUserInput } from './csp-schedule-unit-member-update-without-user.input';
import { CspScheduleUnitMemberCreateWithoutUserInput } from './csp-schedule-unit-member-create-without-user.input';

@InputType()
export class CspScheduleUnitMemberUpsertWithWhereUniqueWithoutUserInput {

    @Field(() => CspScheduleUnitMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>;

    @Field(() => CspScheduleUnitMemberUpdateWithoutUserInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberUpdateWithoutUserInput)
    update!: CspScheduleUnitMemberUpdateWithoutUserInput;

    @Field(() => CspScheduleUnitMemberCreateWithoutUserInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberCreateWithoutUserInput)
    create!: CspScheduleUnitMemberCreateWithoutUserInput;
}
