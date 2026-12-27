import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspAdministrativeAreaType } from '../prisma/csp-administrative-area-type.enum';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';
import { CspPorterPosition } from '../csp-porter-position/csp-porter-position.model';
import { CspAdministrativeAreaCount } from './csp-administrative-area-count.output';

@ObjectType()
export class CspAdministrativeArea {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspAdministrativeAreaType, {nullable:false,defaultValue:'OTHER'})
    areaType!: keyof typeof CspAdministrativeAreaType;

    @Field(() => Int, {nullable:false,defaultValue:0})
    sortOrder!: number;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => CspOperationsFacility, {nullable:false})
    facility?: CspOperationsFacility;

    @Field(() => [CspPorterPosition], {nullable:true})
    porterPositions?: Array<CspPorterPosition>;

    @Field(() => CspAdministrativeAreaCount, {nullable:false})
    _count?: CspAdministrativeAreaCount;
}
