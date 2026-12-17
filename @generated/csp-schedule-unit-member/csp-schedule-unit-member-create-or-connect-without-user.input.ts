import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberCreateWithoutUserInput } from './csp-schedule-unit-member-create-without-user.input';

@InputType()
export class CspScheduleUnitMemberCreateOrConnectWithoutUserInput {

    @Field(() => CspScheduleUnitMemberWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>;

    @Field(() => CspScheduleUnitMemberCreateWithoutUserInput, {nullable:false})
    @Type(() => CspScheduleUnitMemberCreateWithoutUserInput)
    create!: CspScheduleUnitMemberCreateWithoutUserInput;
}
