import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityRole } from '../prisma/csp-facility-role.enum';
import { CspOperationsFacilityCreateNestedOneWithoutMembersInput } from '../csp-operations-facility/csp-operations-facility-create-nested-one-without-members.input';

@InputType()
export class CspFacilityMemberCreateWithoutUserInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspFacilityRole, {nullable:false})
    role!: keyof typeof CspFacilityRole;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => CspOperationsFacilityCreateNestedOneWithoutMembersInput, {nullable:false})
    facility!: CspOperationsFacilityCreateNestedOneWithoutMembersInput;
}
