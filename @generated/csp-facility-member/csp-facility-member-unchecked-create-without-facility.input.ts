import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspFacilityRole } from '../prisma/csp-facility-role.enum';

@InputType()
export class CspFacilityMemberUncheckedCreateWithoutFacilityInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => CspFacilityRole, {nullable:false})
    role!: keyof typeof CspFacilityRole;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
