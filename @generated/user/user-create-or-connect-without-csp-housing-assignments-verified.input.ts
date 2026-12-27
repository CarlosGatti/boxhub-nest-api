import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspHousingAssignmentsVerifiedInput } from './user-create-without-csp-housing-assignments-verified.input';

@InputType()
export class UserCreateOrConnectWithoutCspHousingAssignmentsVerifiedInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutCspHousingAssignmentsVerifiedInput, {nullable:false})
    @Type(() => UserCreateWithoutCspHousingAssignmentsVerifiedInput)
    create!: UserCreateWithoutCspHousingAssignmentsVerifiedInput;
}
