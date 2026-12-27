import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateWhereInput } from './csp-inmate-where.input';

@InputType()
export class CspInmateRelationFilter {

    @Field(() => CspInmateWhereInput, {nullable:true})
    is?: CspInmateWhereInput;

    @Field(() => CspInmateWhereInput, {nullable:true})
    isNot?: CspInmateWhereInput;
}
