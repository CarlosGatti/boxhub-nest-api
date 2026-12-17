import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitMemberCreateWithoutUnitInput } from './csp-schedule-unit-member-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitMemberCreateOrConnectWithoutUnitInput } from './csp-schedule-unit-member-create-or-connect-without-unit.input';
import { CspScheduleUnitMemberCreateManyUnitInputEnvelope } from './csp-schedule-unit-member-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitMemberWhereUniqueInput } from './csp-schedule-unit-member-where-unique.input';

@InputType()
export class CspScheduleUnitMemberUncheckedCreateNestedManyWithoutUnitInput {

    @Field(() => [CspScheduleUnitMemberCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateWithoutUnitInput)
    create?: Array<CspScheduleUnitMemberCreateWithoutUnitInput>;

    @Field(() => [CspScheduleUnitMemberCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleUnitMemberCreateOrConnectWithoutUnitInput>;

    @Field(() => CspScheduleUnitMemberCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleUnitMemberCreateManyUnitInputEnvelope)
    createMany?: CspScheduleUnitMemberCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleUnitMemberWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleUnitMemberWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleUnitMemberWhereUniqueInput, 'id' | 'employeeId' | 'unitId_userId'>>;
}
