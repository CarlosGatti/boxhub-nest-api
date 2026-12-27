import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspFacilityMembershipsInput } from './user-create-without-csp-facility-memberships.input';

@InputType()
export class UserCreateOrConnectWithoutCspFacilityMembershipsInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspFacilityMembershipsInput, {nullable:false})
    @Type(() => UserCreateWithoutCspFacilityMembershipsInput)
    create!: UserCreateWithoutCspFacilityMembershipsInput;
}
