import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutCspHousingAssignmentsVerifiedInput } from './user-update-without-csp-housing-assignments-verified.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutCspHousingAssignmentsVerifiedInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutCspHousingAssignmentsVerifiedInput, {nullable:false})
    @Type(() => UserUpdateWithoutCspHousingAssignmentsVerifiedInput)
    data!: UserUpdateWithoutCspHousingAssignmentsVerifiedInput;
}
