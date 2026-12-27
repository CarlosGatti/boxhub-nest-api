import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaType } from './csp-administrative-area-type.enum';

@InputType()
export class NestedEnumCspAdministrativeAreaTypeFilter {

    @Field(() => CspAdministrativeAreaType, {nullable:true})
    equals?: keyof typeof CspAdministrativeAreaType;

    @Field(() => [CspAdministrativeAreaType], {nullable:true})
    in?: Array<keyof typeof CspAdministrativeAreaType>;

    @Field(() => [CspAdministrativeAreaType], {nullable:true})
    notIn?: Array<keyof typeof CspAdministrativeAreaType>;

    @Field(() => NestedEnumCspAdministrativeAreaTypeFilter, {nullable:true})
    not?: NestedEnumCspAdministrativeAreaTypeFilter;
}
