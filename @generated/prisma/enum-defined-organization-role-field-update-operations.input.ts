import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationRole } from './defined-organization-role.enum';

@InputType()
export class EnumDefinedOrganizationRoleFieldUpdateOperationsInput {

    @Field(() => DefinedOrganizationRole, {nullable:true})
    set?: keyof typeof DefinedOrganizationRole;
}
