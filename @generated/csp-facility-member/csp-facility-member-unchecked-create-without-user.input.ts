import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityRole } from '../prisma/csp-facility-role.enum';

@InputType()
export class CspFacilityMemberUncheckedCreateWithoutUserInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => CspFacilityRole, {nullable:false})
    role!: keyof typeof CspFacilityRole;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
