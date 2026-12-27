import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileWhereInput } from './csp-display-profile-where.input';

@InputType()
export class CspDisplayProfileRelationFilter {

    @Field(() => CspDisplayProfileWhereInput, {nullable:true})
    is?: CspDisplayProfileWhereInput;

    @Field(() => CspDisplayProfileWhereInput, {nullable:true})
    isNot?: CspDisplayProfileWhereInput;
}
