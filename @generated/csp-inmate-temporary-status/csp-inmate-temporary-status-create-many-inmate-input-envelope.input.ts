import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusCreateManyInmateInput } from './csp-inmate-temporary-status-create-many-inmate.input';
import { Type } from 'class-transformer';

@InputType()
export class CspInmateTemporaryStatusCreateManyInmateInputEnvelope {

    @Field(() => [CspInmateTemporaryStatusCreateManyInmateInput], {nullable:false})
    @Type(() => CspInmateTemporaryStatusCreateManyInmateInput)
    data!: Array<CspInmateTemporaryStatusCreateManyInmateInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
