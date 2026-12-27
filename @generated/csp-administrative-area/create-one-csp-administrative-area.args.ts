import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAdministrativeAreaCreateInput } from './csp-administrative-area-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspAdministrativeAreaArgs {

    @Field(() => CspAdministrativeAreaCreateInput, {nullable:false})
    @Type(() => CspAdministrativeAreaCreateInput)
    data!: CspAdministrativeAreaCreateInput;
}
