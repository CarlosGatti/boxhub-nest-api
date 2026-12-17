import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleCodeCreateWithoutUnitInput } from './csp-schedule-code-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspScheduleCodeCreateOrConnectWithoutUnitInput } from './csp-schedule-code-create-or-connect-without-unit.input';
import { CspScheduleCodeCreateManyUnitInputEnvelope } from './csp-schedule-code-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspScheduleCodeWhereUniqueInput } from './csp-schedule-code-where-unique.input';

@InputType()
export class CspScheduleCodeUncheckedCreateNestedManyWithoutUnitInput {

    @Field(() => [CspScheduleCodeCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleCodeCreateWithoutUnitInput)
    create?: Array<CspScheduleCodeCreateWithoutUnitInput>;

    @Field(() => [CspScheduleCodeCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspScheduleCodeCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspScheduleCodeCreateOrConnectWithoutUnitInput>;

    @Field(() => CspScheduleCodeCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspScheduleCodeCreateManyUnitInputEnvelope)
    createMany?: CspScheduleCodeCreateManyUnitInputEnvelope;

    @Field(() => [CspScheduleCodeWhereUniqueInput], {nullable:true})
    @Type(() => CspScheduleCodeWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspScheduleCodeWhereUniqueInput, 'id' | 'unitId_code'>>;
}
