import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspFacilityMembershipsInput } from './user-create-without-csp-facility-memberships.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspFacilityMembershipsInput } from './user-create-or-connect-without-csp-facility-memberships.input';
import { UserUpsertWithoutCspFacilityMembershipsInput } from './user-upsert-without-csp-facility-memberships.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutCspFacilityMembershipsInput } from './user-update-to-one-with-where-without-csp-facility-memberships.input';

@InputType()
export class UserUpdateOneRequiredWithoutCspFacilityMembershipsNestedInput {

    @Field(() => UserCreateWithoutCspFacilityMembershipsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspFacilityMembershipsInput)
    create?: UserCreateWithoutCspFacilityMembershipsInput;

    @Field(() => UserCreateOrConnectWithoutCspFacilityMembershipsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspFacilityMembershipsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspFacilityMembershipsInput;

    @Field(() => UserUpsertWithoutCspFacilityMembershipsInput, {nullable:true})
    @Type(() => UserUpsertWithoutCspFacilityMembershipsInput)
    upsert?: UserUpsertWithoutCspFacilityMembershipsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutCspFacilityMembershipsInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutCspFacilityMembershipsInput)
    update?: UserUpdateToOneWithWhereWithoutCspFacilityMembershipsInput;
}
