import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCreateWithoutUserInput } from './csp-schedule-unit-member-create-without-user.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberCreateOrConnectWithoutUserInput } from './csp-schedule-unit-member-create-or-connect-without-user.input';
import { CspScheduleUnitMemberCreateManyUserInputEnvelope } from './csp-schedule-unit-member-create-many-user-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';

@InputType()
export class CspScheduleUnitMemberUncheckedCreateNestedManyWithoutUserInput {

    @Field(() => [CspScheduleUnitMemberCreateWithoutUserInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateWithoutUserInput)
    create?: Array<CspScheduleUnitMemberCreateWithoutUserInput>;

    @Field(() => [CspScheduleUnitMemberCreateOrConnectWithoutUserInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateOrConnectWithoutUserInput)
    connectOrCreate?: Array<CspScheduleUnitMemberCreateOrConnectWithoutUserInput>;

    @Field(() => CspScheduleUnitMemberCreateManyUserInputEnvelope, {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateManyUserInputEnvelope)
    createMany?: CspScheduleUnitMemberCreateManyUserInputEnvelope;

    @Field(() => [CspScheduleUnitMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>>;
}
