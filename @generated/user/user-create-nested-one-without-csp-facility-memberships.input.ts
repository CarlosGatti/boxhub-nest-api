import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspFacilityMembershipsInput } from './user-create-without-csp-facility-memberships.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspFacilityMembershipsInput } from './user-create-or-connect-without-csp-facility-memberships.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspFacilityMembershipsInput {

    @Field(() => UserCreateWithoutCspFacilityMembershipsInput, {nullable:true})
    @Type(() => UserCreateWithoutCspFacilityMembershipsInput)
    create?: UserCreateWithoutCspFacilityMembershipsInput;

    @Field(() => UserCreateOrConnectWithoutCspFacilityMembershipsInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspFacilityMembershipsInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspFacilityMembershipsInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
