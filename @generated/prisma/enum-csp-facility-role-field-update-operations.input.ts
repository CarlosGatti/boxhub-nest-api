import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityRole } from './csp-facility-role.enum';

@InputType()
export class EnumCspFacilityRoleFieldUpdateOperationsInput {

    @Field(() => CspFacilityRole, {nullable:true})
    set?: keyof typeof CspFacilityRole;
}
