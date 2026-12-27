import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterPositionCreateManyAdministrativeAreaInput } from './csp-porter-position-create-many-administrative-area.input';
import { Type } from 'class-transformer';

@InputType()
export class CspPorterPositionCreateManyAdministrativeAreaInputEnvelope {

    @Field(() => [CspPorterPositionCreateManyAdministrativeAreaInput], {nullable:false})
    @Type(() => CspPorterPositionCreateManyAdministrativeAreaInput)
    data!: Array<CspPorterPositionCreateManyAdministrativeAreaInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
