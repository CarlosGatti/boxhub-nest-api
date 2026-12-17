import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutMembersInput } from './csp-schedule-unit-create-without-members.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutMembersInput } from './csp-schedule-unit-create-or-connect-without-members.input';
import { CspScheduleUnitUpsertWithoutMembersInput } from './csp-schedule-unit-upsert-without-members.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { CspScheduleUnitUpdateToOneWithWhereWithoutMembersInput } from './csp-schedule-unit-update-to-one-with-where-without-members.input';

@InputType()
export class CspScheduleUnitUpdateOneRequiredWithoutMembersNestedInput {

    @Field(() => CspScheduleUnitCreateWithoutMembersInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutMembersInput)
    create?: CspScheduleUnitCreateWithoutMembersInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutMembersInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutMembersInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutMembersInput;

    @Field(() => CspScheduleUnitUpsertWithoutMembersInput, {nullable:true})
    @Type(() => CspScheduleUnitUpsertWithoutMembersInput)
    upsert?: CspScheduleUnitUpsertWithoutMembersInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitUpdateToOneWithWhereWithoutMembersInput, {nullable:true})
    @Type(() => CspScheduleUnitUpdateToOneWithWhereWithoutMembersInput)
    update?: CspScheduleUnitUpdateToOneWithWhereWithoutMembersInput;
}
