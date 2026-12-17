import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutMembersInput } from './csp-schedule-unit-create-without-members.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutMembersInput } from './csp-schedule-unit-create-or-connect-without-members.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';

@InputType()
export class CspScheduleUnitCreateNestedOneWithoutMembersInput {

    @Field(() => CspScheduleUnitCreateWithoutMembersInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutMembersInput)
    create?: CspScheduleUnitCreateWithoutMembersInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutMembersInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutMembersInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutMembersInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;
}
