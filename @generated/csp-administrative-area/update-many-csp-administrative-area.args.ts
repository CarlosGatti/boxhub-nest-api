import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAdministrativeAreaUpdateManyMutationInput } from './csp-administrative-area-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaWhereInput } from './csp-administrative-area-where.input';

@ArgsType()
export class UpdateManyCspAdministrativeAreaArgs {

    @Field(() => CspAdministrativeAreaUpdateManyMutationInput, {nullable:false})
    @Type(() => CspAdministrativeAreaUpdateManyMutationInput)
    data!: CspAdministrativeAreaUpdateManyMutationInput;

    @Field(() => CspAdministrativeAreaWhereInput, {nullable:true})
    @Type(() => CspAdministrativeAreaWhereInput)
    where?: CspAdministrativeAreaWhereInput;
}
