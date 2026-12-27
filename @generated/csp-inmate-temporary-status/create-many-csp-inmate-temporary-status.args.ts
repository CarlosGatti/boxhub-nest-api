import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusCreateManyInput } from './csp-inmate-temporary-status-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspInmateTemporaryStatusArgs {

    @Field(() => [CspInmateTemporaryStatusCreateManyInput], {nullable:false})
    @Type(() => CspInmateTemporaryStatusCreateManyInput)
    data!: Array<CspInmateTemporaryStatusCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
