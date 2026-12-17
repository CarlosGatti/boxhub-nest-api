import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberUpdateWithoutUserInput } from './csp-schedule-unit-member-update-without-user.input';

@InputType()
export class CspScheduleUnitMemberUpdateWithWhereUniqueWithoutUserInput {

    @Field(() => CspScheduleUnitMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>;

    @Field(() => CspScheduleUnitMemberUpdateWithoutUserInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberUpdateWithoutUserInput)
    data!: CspScheduleUnitMemberUpdateWithoutUserInput;
}
