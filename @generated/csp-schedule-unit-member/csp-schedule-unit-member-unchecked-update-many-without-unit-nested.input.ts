import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCreateWithoutUnitInput } from './csp-schedule-unit-member-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberCreateOrConnectWithoutUnitInput } from './csp-schedule-unit-member-create-or-connect-without-unit.input';
import { CspScheduleUnitMemberUpsertWithWhereUniqueWithoutUnitInput } from './csp-schedule-unit-member-upsert-with-where-unique-without-unit.input';
import { CspScheduleUnitMemberCreateManyUnitInputEnvelope } from './csp-schedule-unit-member-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';
import { CspScheduleUnitMemberUpdateWithWhereUniqueWithoutUnitInput } from './csp-schedule-unit-member-update-with-where-unique-without-unit.input';
import { CspScheduleUnitMemberUpdateManyWithWhereWithoutUnitInput } from './csp-schedule-unit-member-update-many-with-where-without-unit.input';
import { CspScheduleUnitMemberScalarWhereInput } from './csp-schedule-unit-member-scalar-where.input';

@InputType()
export class CspScheduleUnitMemberUncheckedUpdateManyWithoutUnitNestedInput {

    @Field(() => [CspScheduleUnitMemberCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateWithoutUnitInput)
    create?: Array<CspScheduleUnitMemberCreateWithoutUnitInput>;

    @Field(() => [CspScheduleUnitMemberCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleUnitMemberCreateOrConnectWithoutUnitInput>;

    @Field(() => [CspScheduleUnitMemberUpsertWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberUpsertWithWhereUniqueWithoutUnitInput)
    upsert?: Array<CspScheduleUnitMemberUpsertWithWhereUniqueWithoutUnitInput>;

    @Field(() => CspScheduleUnitMemberCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateManyUnitInputEnvelope)
    createMany?: CspScheduleUnitMemberCreateManyUnitInputEnvelope;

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

    @Field(() => [CspScheduleUnitMemberUpdateWithWhereUniqueWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberUpdateWithWhereUniqueWithoutUnitInput)
    update?: Array<CspScheduleUnitMemberUpdateWithWhereUniqueWithoutUnitInput>;

    @Field(() => [CspScheduleUnitMemberUpdateManyWithWhereWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberUpdateManyWithWhereWithoutUnitInput)
    updateMany?: Array<CspScheduleUnitMemberUpdateManyWithWhereWithoutUnitInput>;

    @Field(() => [CspScheduleUnitMemberScalarWhereInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberScalarWhereInput)
    deleteMany?: Array<CspScheduleUnitMemberScalarWhereInput>;
}
