import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaWhereInput } from './csp-administrative-area-where.input';

@InputType()
export class CspAdministrativeAreaNullableRelationFilter {

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    is?: CspAdministrativeAreaWhereInput;

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    isNot?: CspAdministrativeAreaWhereInput;
}
