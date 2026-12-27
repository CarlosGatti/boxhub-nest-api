import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaType } from './csp-administrative-area-type.enum';

@InputType()
export class EnumCspAdministrativeAreaTypeFieldUpdateOperationsInput {

    @Field(() => CspAdministrativeAreaType, {nullable:true})
    set?: keyof typeof CspAdministrativeAreaType;
}
