import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCreateWithoutUserInput } from './csp-schedule-unit-member-create-without-user.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberCreateOrConnectWithoutUserInput } from './csp-schedule-unit-member-create-or-connect-without-user.input';
import { CspScheduleUnitMemberUpsertWithWhereUniqueWithoutUserInput } from './csp-schedule-unit-member-upsert-with-where-unique-without-user.input';
import { CspScheduleUnitMemberCreateManyUserInputEnvelope } from './csp-schedule-unit-member-create-many-user-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';
import { CspScheduleUnitMemberUpdateWithWhereUniqueWithoutUserInput } from './csp-schedule-unit-member-update-with-where-unique-without-user.input';
import { CspScheduleUnitMemberUpdateManyWithWhereWithoutUserInput } from './csp-schedule-unit-member-update-many-with-where-without-user.input';
import { CspScheduleUnitMemberScalarWhereInput } from './csp-schedule-unit-member-scalar-where.input';

@InputType()
export class CspScheduleUnitMemberUncheckedUpdateManyWithoutUserNestedInput {

    @Field(() => [CspScheduleUnitMemberCreateWithoutUserInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateWithoutUserInput)
    create?: Array<CspScheduleUnitMemberCreateWithoutUserInput>;

    @Field(() => [CspScheduleUnitMemberCreateOrConnectWithoutUserInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateOrConnectWithoutUserInput)
    connectOrCreate?: Array<CspScheduleUnitMemberCreateOrConnectWithoutUserInput>;

    @Field(() => [CspScheduleUnitMemberUpsertWithWhereUniqueWithoutUserInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberUpsertWithWhereUniqueWithoutUserInput)
    upsert?: Array<CspScheduleUnitMemberUpsertWithWhereUniqueWithoutUserInput>;

    @Field(() => CspScheduleUnitMemberCreateManyUserInputEnvelope, {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateManyUserInputEnvelope)
    createMany?: CspScheduleUnitMemberCreateManyUserInputEnvelope;

    @Field(() => [CspScheduleUnitMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    set?: Array<Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>>;

    @Field(() => [CspScheduleUnitMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>>;

    @Field(() => [CspScheduleUnitMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>>;

    @Field(() => [CspScheduleUnitMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>>;

    @Field(() => [CspScheduleUnitMemberUpdateWithWhereUniqueWithoutUserInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberUpdateWithWhereUniqueWithoutUserInput)
    update?: Array<CspScheduleUnitMemberUpdateWithWhereUniqueWithoutUserInput>;

    @Field(() => [CspScheduleUnitMemberUpdateManyWithWhereWithoutUserInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberUpdateManyWithWhereWithoutUserInput)
    updateMany?: Array<CspScheduleUnitMemberUpdateManyWithWhereWithoutUserInput>;

    @Field(() => [CspScheduleUnitMemberScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberScalarWhereInput)
    deleteMany?: Array<CspScheduleUnitMemberScalarWhereInput>;
}
