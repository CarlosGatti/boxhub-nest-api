import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspHousingAssignmentsVerifiedInput } from './user-create-without-csp-housing-assignments-verified.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspHousingAssignmentsVerifiedInput } from './user-create-or-connect-without-csp-housing-assignments-verified.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutCspHousingAssignmentsVerifiedInput {

    @Field(() => UserCreateWithoutCspHousingAssignmentsVerifiedInput, {nullable:true})
    @Type(() => UserCreateWithoutCspHousingAssignmentsVerifiedInput)
    create?: UserCreateWithoutCspHousingAssignmentsVerifiedInput;

    @Field(() => UserCreateOrConnectWithoutCspHousingAssignmentsVerifiedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspHousingAssignmentsVerifiedInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspHousingAssignmentsVerifiedInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
