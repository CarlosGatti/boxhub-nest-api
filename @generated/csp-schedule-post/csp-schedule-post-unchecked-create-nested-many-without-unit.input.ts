import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostCreateWithoutUnitInput } from './csp-schedule-post-create-without-unit.input';
import { Type } from 'class-transformer';
import { CspSchedulePostCreateOrConnectWithoutUnitInput } from './csp-schedule-post-create-or-connect-without-unit.input';
import { CspSchedulePostCreateManyUnitInputEnvelope } from './csp-schedule-post-create-many-unit-input-envelope.input';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';

@InputType()
export class CspSchedulePostUncheckedCreateNestedManyWithoutUnitInput {

    @Field(() => [CspSchedulePostCreateWithoutUnitInput], {nullable:true})
    @Type(() => CspSchedulePostCreateWithoutUnitInput)
    create?: Array<CspSchedulePostCreateWithoutUnitInput>;

    @Field(() => [CspSchedulePostCreateOrConnectWithoutUnitInput], {nullable:true})
    @Type(() => CspSchedulePostCreateOrConnectWithoutUnitInput)
    connectOrCreate?: Array<CspSchedulePostCreateOrConnectWithoutUnitInput>;

    @Field(() => CspSchedulePostCreateManyUnitInputEnvelope, {nullable:true})
    @Type(() => CspSchedulePostCreateManyUnitInputEnvelope)
    createMany?: CspSchedulePostCreateManyUnitInputEnvelope;

    @Field(() => [CspSchedulePostWhereUniqueInput], {nullable:true})
    @Type(() => CspSchedulePostWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>>;
}
