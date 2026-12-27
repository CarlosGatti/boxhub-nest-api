import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutCspHousingAssignmentsVerifiedInput } from './user-update-without-csp-housing-assignments-verified.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutCspHousingAssignmentsVerifiedInput } from './user-create-without-csp-housing-assignments-verified.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutCspHousingAssignmentsVerifiedInput {

    @Field(() => UserUpdateWithoutCspHousingAssignmentsVerifiedInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspHousingAssignmentsVerifiedInput)
    update!: UserUpdateWithoutCspHousingAssignmentsVerifiedInput;

    @Field(() => UserCreateWithoutCspHousingAssignmentsVerifiedInput, {nullable:false})
    @Type(() => UserCreateWithoutCspHousingAssignmentsVerifiedInput)
    create!: UserCreateWithoutCspHousingAssignmentsVerifiedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
