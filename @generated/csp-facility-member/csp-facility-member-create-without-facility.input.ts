import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityRole } from '../prisma/csp-facility-role.enum';
import { UserCreateNestedOneWithoutCspFacilityMembershipsInput } from '../user/user-create-nested-one-without-csp-facility-memberships.input';
import { Type } from 'class-transformer';

@InputType()
export class CspFacilityMemberCreateWithoutFacilityInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspFacilityRole, {nullable:false})
    role!: keyof typeof CspFacilityRole;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => UserCreateNestedOneWithoutCspFacilityMembershipsInput, {nullable:false})
    @Type(() => UserCreateNestedOneWithoutCspFacilityMembershipsInput)
    user!: UserCreateNestedOneWithoutCspFacilityMembershipsInput;
}
