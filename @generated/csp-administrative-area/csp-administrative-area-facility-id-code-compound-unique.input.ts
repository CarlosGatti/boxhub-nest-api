import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspAdministrativeAreaFacilityIdCodeCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;
}
