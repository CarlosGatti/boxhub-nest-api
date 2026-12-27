import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaScalarWhereInput } from './csp-administrative-area-scalar-where.input';
import { Type } from 'class-transformer';
import { CspAdministrativeAreaUpdateManyMutationInput } from './csp-administrative-area-update-many-mutation.input';

@InputType()
export class CspAdministrativeAreaUpdateManyWithWhereWithoutFacilityInput {

    @Field(() => CspAdministrativeAreaScalarWhereInput, {nullable:false})
    @Type(() => CspAdministrativeAreaScalarWhereInput)
    where!: CspAdministrativeAreaScalarWhereInput;

    @Field(() => CspAdministrativeAreaUpdateManyMutationInput, {nullable:false})
    @Type(() => CspAdministrativeAreaUpdateManyMutationInput)
    data!: CspAdministrativeAreaUpdateManyMutationInput;
}
