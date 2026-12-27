import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateCreateManyInput } from './csp-inmate-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspInmateArgs {

    @Field(() => [CspInmateCreateManyInput], {nullable:false})
    @Type(() => CspInmateCreateManyInput)
    data!: Array<CspInmateCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
