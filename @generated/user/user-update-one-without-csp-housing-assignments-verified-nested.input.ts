import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutCspHousingAssignmentsVerifiedInput } from './user-create-without-csp-housing-assignments-verified.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutCspHousingAssignmentsVerifiedInput } from './user-create-or-connect-without-csp-housing-assignments-verified.input';
import { UserUpsertWithoutCspHousingAssignmentsVerifiedInput } from './user-upsert-without-csp-housing-assignments-verified.input';
import { UserWhereInput } from './user-where.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutCspHousingAssignmentsVerifiedInput } from './user-update-to-one-with-where-without-csp-housing-assignments-verified.input';

@InputType()
export class UserUpdateOneWithoutCspHousingAssignmentsVerifiedNestedInput {

    @Field(() => UserCreateWithoutCspHousingAssignmentsVerifiedInput, {nullable:true})
    @Type(() => UserCreateWithoutCspHousingAssignmentsVerifiedInput)
    create?: UserCreateWithoutCspHousingAssignmentsVerifiedInput;

    @Field(() => UserCreateOrConnectWithoutCspHousingAssignmentsVerifiedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutCspHousingAssignmentsVerifiedInput)
    connectOrCreate?: UserCreateOrConnectWithoutCspHousingAssignmentsVerifiedInput;

    @Field(() => UserUpsertWithoutCspHousingAssignmentsVerifiedInput, {nullable:true})
    @Type(() => UserUpsertWithoutCspHousingAssignmentsVerifiedInput)
    upsert?: UserUpsertWithoutCspHousingAssignmentsVerifiedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    disconnect?: UserWhereInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    delete?: UserWhereInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutCspHousingAssignmentsVerifiedInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutCspHousingAssignmentsVerifiedInput)
    update?: UserUpdateToOneWithWhereWithoutCspHousingAssignmentsVerifiedInput;
}
