import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusWhereInput } from './csp-inmate-temporary-status-where.input';

@InputType()
export class CspInmateTemporaryStatusListRelationFilter {

    @Field(() => CspInmateTemporaryStatusWhereInput, {nullable:true})
    every?: CspInmateTemporaryStatusWhereInput;

    @Field(() => CspInmateTemporaryStatusWhereInput, {nullable:true})
    some?: CspInmateTemporaryStatusWhereInput;

    @Field(() => CspInmateTemporaryStatusWhereInput, {nullable:true})
    none?: CspInmateTemporaryStatusWhereInput;
}
