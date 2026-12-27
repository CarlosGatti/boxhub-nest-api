import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAdministrativeAreaCreateManyInput } from './csp-administrative-area-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspAdministrativeAreaArgs {

    @Field(() => [CspAdministrativeAreaCreateManyInput], {nullable:false})
    @Type(() => CspAdministrativeAreaCreateManyInput)
    data!: Array<CspAdministrativeAreaCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
